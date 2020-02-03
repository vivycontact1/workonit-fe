import React, { Component, Fragment } from "react";
import { Button, Tooltip, LinearProgress, Typography } from "@material-ui/core";
import CloudUploadIcon from "@material-ui/icons/CloudUpload";
import RestService from "../services/RestService.js";
import {
  contentTypes,
  baseUrl,
  defaultFileSize
} from "./../utils/Constants.js";
import { texts } from "../data/WOTApplicationTexts.js";
import WOTSnackBar from "./WOTSnackBar";
import WOTGrid from "./WOTGrid.js";
import { bytesToSize } from "../utils/ComponentUtils.js";

class WOTFileUpload extends Component {
  constructor(props) {
    super(props);
    this.state = {
      uploading: false,
      displayName: null,
      fileObj: {
        type: null,
        file_name: null,
        signedObject: null
      },
      errorMsg: null
    };
    this.restService = new RestService();
  }

  handleUploadFile = async event => {
    let file = event.target.files[0];
    this.setState({ uploading: true });
    if (this.state.uploading || !file) {
      return;
    }

    let fileName = file.name;
    let displayName = null;
    let s3url = null;
    let formValues = null;
    let errorMsg = null;

    if (file.size > defaultFileSize) {
      console.log("file is too big");
      errorMsg = texts.fileTooBig.replace("{0}", bytesToSize(defaultFileSize));
    }

    /*get the info to upload from backend to call s3*/
    if (!errorMsg) {
      await this.restService
        .post(
          baseUrl + "/employer/" + this.props.uuid + "/signed-s3-upload",
          {
            file_name: file.name,
            size: file.size,
            content_type: file.type
          },
          {
            headers: { "Content-Type": contentTypes.json }
          }
        )
        .then(response => {
          s3url = response.data.url;
          formValues = response.data.fields;

          this.setState({
            fileObj: {
              type: this.props.type,
              file_name: formValues.key,
              signed_object: response.data.signed_object
            }
          });
        })
        .catch(function(error) {
          displayName = null;
          errorMsg = texts.fileUploadError;
          if (error && error.response) {
            console.log("Error Calling backend: ", error.response.status);
            if (error.response.status === 409) {
              if (error.response.data.code === "CONFLICT_UPLOAD_FILE_TYPE") {
                errorMsg = texts.fileNotSupported;
              }
            }
          } else {
            console.log("Upload error. HTTP error/status code=", error.message);
          }
        });
    }
    /*upload to s3*/
    const data = new FormData();

    for (var key in formValues) {
      data.append(key, formValues[key]);
    }

    data.append("file", file);
    if (!errorMsg) {
      await this.restService
        .post(s3url, data, {
          headers: { "Content-Type": file.type }
        })
        .then(response => {
          if (fileName.length > 15) {
            displayName =
              fileName.substring(0, 10) + "..." + fileName.split(".").pop();
          }
          console.log("File " + file.name + " is uploaded");
          this.props.action(this.props.type, this.state.fileObj);
        })
        .catch(function(error) {
          errorMsg = texts.fileUploadCloudError;
          if (error && error.response) {
            //HTTP error happened
            console.log(
              "Upload error. HTTP error/status code=",
              error.response.status
            );
          } else {
            //some other error happened
            console.log("Upload error. HTTP error/status code=", error.message);
          }
        });
    }
    this.setState({
      displayName: displayName,
      uploading: false,
      errorMsg: errorMsg
    });
    //*/
  };

  handleFileCancel = event => {
    this.restService
      .delete("http://localhost:8080/delete/" + this.state.fileObj.name)
      .then(response => {
        console.log("File " + this.state.fileObj.name + " is deleted");
        this.setState({
          uploading: false,
          displayName: null,
          fileObj: { type: null, file_name: null, signed_object: null }
        });
      })
      .catch(function(error) {
        console.log(error);
        if (error.response) {
          //HTTP error happened
          console.log(
            "Upload error. HTTP error/status code=",
            error.response.status
          );
        } else {
          //some other error happened
          console.log("Upload error. HTTP error/status code=", error.message);
        }
      });
    //temporary and will be removed when actual deletion is implemented
    this.setState({
      uploading: false,
      displayName: null,
      fileObj: { type: null, file_name: null, signed_object: null }
    });
    this.props.action(this.props.type, this.state.fileObj);
  };

  render() {
    return (
      <Fragment>
        {!this.state.uploading ? (
          <WOTGrid style={{ padding: 5 }}>
            <Typography
              style={{ paddingRight: 10 }}
              variant="body1"
              color="textSecondary"
            >
              {this.props.title}
            </Typography>
            <Button
              style={
                this.props.title
                  ? { padding: 0 }
                  : {
                      paddingTop: 12,
                      paddingLeft: 10,
                      paddingRight: 10,
                      paddingBottom: 14
                    }
              }
              disabled={this.state.uploading}
              onChange={event => this.handleUploadFile(event)}
              component="label"
            >
              <Tooltip title={texts.attachFiles}>
                {this.state.uploading ? (
                  <CloudUploadIcon
                    style={{ fontSize: "30px" }}
                  ></CloudUploadIcon>
                ) : (
                  <CloudUploadIcon
                    style={{ fontSize: "30px", color: "green" }}
                  ></CloudUploadIcon>
                )}
              </Tooltip>
              <input
                type="file"
                style={{ display: "none" }}
                accept="image/x-png,image/gif,image/jpeg,application/pdf"
              />
            </Button>
          </WOTGrid>
        ) : (
          <WOTGrid
            style={{
              marginTop: 20,
              padding: 10
            }}
          >
            <LinearProgress variant="query" />
          </WOTGrid>
        )}

        {this.state.displayName && (
          <WOTGrid
            style={{
              padding: 5
            }}
          >
            <WOTSnackBar
              variant="success"
              message={this.state.displayName}
              close
              onClose={event => this.handleFileCancel(event)}
            />
          </WOTGrid>
        )}
        {this.state.errorMsg && (
          <WOTSnackBar variant="error" message={this.state.errorMsg} />
        )}
      </Fragment>
    );
  }
}

export default WOTFileUpload;

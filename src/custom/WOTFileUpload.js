import React, { Component } from "react";
import {
  Grid,
  Button,
  Tooltip,
  LinearProgress,
  Typography
} from "@material-ui/core";
import CloudUploadIcon from "@material-ui/icons/CloudUpload";
import RestService from "../services/RestService.js";
import { contentTypes, baseUrl } from "./../utils/Constants.js";
import { texts } from "../data/WOTApplicationTexts.js";
import WOTSnackBar from "./WOTSnackBar";

class WOTFileUpload extends Component {
  constructor(props) {
    super(props);
    this.state = {
      uploading: false,
      displayName: null,
      error: null,
      fileObj: {
        type: null,
        file_name: null,
        signedObject: null
      }
    };
    this.restService = new RestService();
  }

  handleUploadFile = async event => {
    if (this.state.uploading) {
      return;
    }

    let file = event.target.files[0];
    let displayName = file.name;
    let s3url = null;
    let formValues = null;

    if (displayName.length > 15) {
      displayName =
        displayName.substring(0, 10) + "..." + displayName.split(".").pop();
    }

    this.setState({ displayName: displayName, uploading: true });

    /*get the info to upload from backend to call s3*/
    await this.restService
      .post(
        baseUrl + "/employer/" + this.props.uuid + "/signed-s3-upload",
        {
          file_name: file.name,
          size: file.size,
          content_type: contentTypes.pdf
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
        this.setState({ displayName: null, uploading: false });

        console.log(error);

        if (error.response) {
          console.log("Error Calling backend: ", error.response.status);
        } else {
          console.log("Upload error. HTTP error/status code=", error.message);
        }
      });

    /*upload to s3*/
    const data = new FormData();

    for (var key in formValues) {
      data.append(key, formValues[key]);
    }

    data.append("file", file);
    if (file.size > 5000000) {
      console.log("file is too big");
      return;
    }

    await this.restService
      .post(s3url, data, {
        headers: { "Content-Type": contentTypes.pdf }
      })
      .then(response => {
        this.setState({
          uploading: false
        });
        console.log("File " + file.name + " is uploaded");
        this.props.action(this.props.type, this.state.fileObj);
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
      <Grid container style={this.props.style} alignItems="flex-start">
        {!this.state.displayName ? (
          <Grid item xs={12} style={{ padding: 5 }}>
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
              disabled={this.state.uploadDisabled}
              onChange={event => this.handleUploadFile(event)}
              component="label"
            >
              <Tooltip title={texts.attachFiles}>
                {this.state.uploadDisabled ? (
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
                accept={contentTypes.pdf}
              />
            </Button>
          </Grid>
        ) : null}
        {this.state.uploading ? (
          <Grid
            item
            xs={12}
            style={{
              marginTop: 20,
              padding: 10
            }}
          >
            <LinearProgress variant="query" />
          </Grid>
        ) : null}

        {this.state.displayName && !this.state.uploading ? (
          <Grid
            item
            xs={12}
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
          </Grid>
        ) : null}
      </Grid>
    );
  }
}

export default WOTFileUpload;

import React, { Component } from "react";
import {
  Grid,
  Button,
  Tooltip,
  LinearProgress,
  IconButton
} from "@material-ui/core";
import CloudUploadIcon from "@material-ui/icons/CloudUpload";
import DeleteIcon from "@material-ui/icons/Delete";
import WOTMessage from "./WOTMessage";
import FileService from "../services/FileService.js";
import RestService from "../services/RestService.js";

class WOTFileUpload extends Component {
  constructor(props) {
    super(props);
    this.state = {
      uploadDisabled: false,
      fileName: null,
      fileType: null,
      signedObject: null,
      fileSize: null
    };
    this.fileService = new FileService();
    this.restService = new RestService();
  }
  handleUploadFile = event => {
    /*get the token from backend */
    this.setState({
      signedObject: "thisissignedObject"
    });
    this.restService
      .get("")
      .then(response => {})
      .catch(function(error) {
        console.log(error);
        if (error.response) {
          //HTTP error happened
          console.log("Error Calling backend: ", error.response.status);
        } else {
          //some other error happened
          console.log("Upload error. HTTP error/status code=", error.message);
        }
      });
    //end
    const data = new FormData();
    let file = event.target.files[0];
    console.log("Uploading file", file);
    data.append("file", file);
    //data.append("name", fieldName);
    if (file.size > 5000000) {
      console.log("file is too big");
      return;
    }
    data.append("description", "this is a file upload");
    if (this.state.uploadDisabled) {
      return;
    }
    this.setState({ uploadDisabled: true });
    this.fileService
      .upload(data)
      .then(response => {
        setTimeout(() => {
          this.setState({
            uploadDisabled: false,
            fileName: file.name,
            fileType: file.type,
            fileSize: file.size
          });
        }, 2000);
        console.log("File " + file.name + " is uploaded");
        this.props.action(
          this.props.type,
          file.type,
          file.name,
          this.state.signedObject,
          file.size
        );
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
  };

  handleFileCancel = event => {
    console.log("in component cancel");
    setTimeout(3000);
    this.fileService
      .delete(this.state.fileName)
      .then(response => {
        console.log("File " + this.state.fileName + " is deleted");
        this.setState({ uploadDisabled: false });
        this.setState({ fileName: null, fileType: null });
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
    this.props.action(this.state.fileName);
  };

  render() {
    return (
      <Grid container>
        <Grid item xs={12}>
          <Button
            disabled={this.state.uploadDisabled}
            onChange={event => this.handleUploadFile(event)}
            component="label"
          >
            <Tooltip title={"texts.attachFiles"}>
              {this.state.uploadDisabled ? (
                <CloudUploadIcon style={{ fontSize: "50px" }}></CloudUploadIcon>
              ) : (
                <CloudUploadIcon
                  style={{ fontSize: "50px", color: "green" }}
                ></CloudUploadIcon>
              )}
            </Tooltip>
            <input
              type="file"
              style={{ display: "none" }}
              accept="image/x-png,image/gif,image/jpeg,application/pdf"
            />
          </Button>
        </Grid>
        {this.state.uploadDisabled ? (
          <Grid
            item
            xs={10}
            style={{
              marginRight: 20
            }}
          >
            <LinearProgress variant="query" />
          </Grid>
        ) : null}
        {this.state.fileName && !this.state.uploadDisabled ? (
          <Grid container>
            <Grid item xs={10}>
              <WOTMessage type="file" title={this.state.fileName} />
            </Grid>
            <Grid item xs={2}>
              <IconButton
                aria-label="delete"
                onClick={event => this.handleFileCancel(event)}
              >
                <DeleteIcon
                  style={{
                    fontSize: "20px"
                  }}
                />
              </IconButton>
            </Grid>
          </Grid>
        ) : null}
      </Grid>
    );
  }
}

export default WOTFileUpload;

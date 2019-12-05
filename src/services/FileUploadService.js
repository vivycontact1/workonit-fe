import { Component } from "react";
import axios from "axios";
//this is backup file will be deleted
class FileUploadService extends Component {
  constructor() {
    super();
    this.state = {
      file: null
    };
  }

  fileUpload = event => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("file", this.state.file[0]);
    axios
      .post(`/test-upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
      .then(response => {
        // handle your response;
      })
      .catch(error => {
        // handle your error
      });
    return "returning";
  };
}

export default FileUploadService;

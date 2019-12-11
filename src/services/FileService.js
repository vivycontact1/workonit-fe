import service from "./Service.js";
import { Component } from "react";

class FileService extends Component {
  uploadWithURL(url, data) {
    //returns Promise object
    return service.getFileClient().post(url, data);
  }

  upload(data) {
    //returns Promise object
    return service.getFileClient().post("/upload", data);
  }

  deleteWithURL(url, fileName) {
    //returns Promise object
    return service.getFileClient().delete(url + fileName);
  }

  delete(fileName) {
    //returns Promise object
    return delete ("/delete/" + fileName);
  }
}

export default FileService;

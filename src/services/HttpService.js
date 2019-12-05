import service from "./Service.js";
import { Component } from "react";

class HttpService extends Component {
  uploadFileToServer(data) {
    //returns Promise object
    return service.getRestClient().post("/upload", data);
  }

  deleteFile(fileName) {
    //returns Promise object
    return service.getRestClient().delete("/delete/" + fileName);
  }

  post(data) {
    return service.getRestClient().post("/form", data);
  }

  get() {
    return service.getRestClient.get("");
  }
}

export default HttpService;

import service from "./Service.js";
import { Component } from "react";

class RestService extends Component {
  post(data) {
    //returns Promise object
    return service.getRestClient().post("/upload", data);
  }

  delete(fileName) {
    //returns Promise object
    return service.getRestClient().delete("/delete/" + fileName);
  }

  get(url) {
    return service.getRestClient().get(url);
  }
}

export default RestService;

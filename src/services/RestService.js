import service from "./Service.js";
import axios from "axios";
import { Component } from "react";

class RestService extends Component {
  post(url, data, headers) {
    debugger;
    return axios.post(url, data, headers);
  }

  delete(url, fileName, headers) {
    //returns Promise object
    return axios.delete(url + fileName, headers);
  }

  get(url, headers) {
    return axios.get(url, headers);
  }
}

export default RestService;

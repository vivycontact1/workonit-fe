import axios from "axios";
import { Component } from "react";
class Service extends Component {
  getFileClient() {
    if (!this.serviceInstance) {
      this.serviceInstance = axios.create({
        baseURL: "http://localhost:8080/",
        timeout: 30000
      });
    }
    return this.serviceInstance;
  }

  getRestClient() {
    if (!this.serviceInstance) {
      this.serviceInstance = axios.create({
        baseURL: "http://localhost:8080/", //decouple between s3 and backend url
        timeout: 30000,
        headers: {
          "Content-Type": "application/json"
        }
      });
    }
    return this.serviceInstance;
  }
}

export default new Service();

import React, { Component, Fragment } from "react";
import SignaturePad from "react-signature-canvas";
import { Grid, Button } from "@material-ui/core";
import sizes from "./../utils/sizes.json";
import { texts } from "../data/WOTApplicationTexts.js";

class WOTSignature extends Component {
  constructor(props) {
    super(props);
    this.size = props.size == null ? "12" : props.size;
    this.state = { width: 480 };
    this.data = null;
  }

  style = {
    backgroundColor: "#e0e0e0"
  };

  componentDidMount() {
    this.setState({ width: this.parent.offsetWidth });
    window.addEventListener("resize", this.setWidth.bind(this));
  }

  setWidth() {
    this.setState({ width: this.parent.offsetWidth });
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    if (this.data) {
      let w = this.state.width;
      let h = Math.round(this.state.width * 0.2);
      var image = new Image();
      image.src = this.data;
      this.signature
        .getCanvas()
        .getContext("2d")
        .drawImage(image, 0, 0, w, h);
    }
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.setWidth.bind(this));
  }

  signature = {};

  clear = () => {
    this.signature.clear();
    this.data = null;
    this.props.onDraw(null);
  };

  handleEnd = async () => {
    if (!this.signature.isEmpty()) {
      this.data = this.signature.toDataURL();
      var newDataURI = await this.resizedataURL(this.data, "120", "24");
      this.props.onDraw(newDataURI);
    }
  };

  resizedataURL = (datas, newWidth, newHeight) => {
    return new Promise(async function(resolve, reject) {
      var img = document.createElement("img");

      img.onload = function() {
        var canvas = document.createElement("canvas");
        var ctx = canvas.getContext("2d");

        canvas.width = newWidth;
        canvas.height = newHeight;

        ctx.drawImage(this, 0, 0, newWidth, newHeight);

        var dataURI = canvas.toDataURL();

        resolve(dataURI);
      };
      img.src = datas;
    });
  };

  render() {
    return (
      <Fragment>
        <Grid
          item
          xs={sizes[this.size].xs}
          sm={sizes[this.size].sm}
          md={sizes[this.size].md}
          lg={sizes[this.size].lg}
          xl={sizes[this.size].xl}
          ref={ref => {
            this.parent = ref;
          }}
        >
          <SignaturePad
            canvasProps={{
              width: this.state.width,
              height: Math.round(this.state.width * 0.2),
              style: {
                backgroundColor: this.style.backgroundColor
              }
            }}
            ref={ref => {
              this.signature = ref;
            }}
            onEnd={this.handleEnd}
          />
        </Grid>
        <Grid item size="6" style={{ marginTop: 16 }}>
          <Button type="button" variant="contained" onClick={this.clear}>
            {texts.clearSignature}
          </Button>
        </Grid>
      </Fragment>
    );
  }
}

export default WOTSignature;

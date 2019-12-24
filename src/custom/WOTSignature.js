import React, { Component, Fragment } from "react";
import SignaturePad from "react-signature-canvas";
import { Grid, Button } from "@material-ui/core";
import sizes from "./../utils/sizes.json";
import { texts } from "../data/WOTApplicationTexts.js";
import { ValidationMsg } from "../utils/ComponentUtils.js";

class WOTSignature extends Component {
  constructor(props) {
    super(props);
    this.size = props.size == null ? "12" : props.size;
    this.state = {
      validationMsg: null
    };
  }

  style = {
    width: "480px",
    height: "96px",
    backgroundColor: "#e0e0e0",
    marginRight: "-8px"
  };

  componentDidMount() {
    if (this.parent.offsetWidth < 450) {
      this.style.width = "240px";
      this.style.height = "48px";
    }
  }

  signature = {};

  clear = () => {
    console.log("here");
    this.setState({ validationMsg: "Signature is required" });
    this.signature.clear();
    this.props.onDraw(null);
  };

  handleEnd = async () => {
    let data = this.signature.toDataURL();

    var image = new Image();
    image.src = data;
    image.style.height = "48px";
    image.style.width = "240px";

    var newDataURI = await this.resizedataURL(data, "120", "24");

    if (newDataURI.length > 100000) {
      console.log("the signature is too big");
      this.setState({ validationMsg: "the signature is too big" });
    } else {
      this.setState({ validationMsg: null });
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
              width: this.style.width,
              height: this.style.height,
              style: {
                backgroundColor: this.style.backgroundColor,
                marginRight: this.style.marginRight
              }
            }}
            ref={ref => {
              this.signature = ref;
            }}
            onEnd={this.handleEnd}
          />
          <ValidationMsg msg={this.state.validationMsg} />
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

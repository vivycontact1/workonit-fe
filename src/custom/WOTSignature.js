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

  signature = {};

  clear = () => {
    console.log("here");
    this.setState({ validationMsg: "Signature is required" });
    this.signature.clear();
  };

  handleEnd = () => {
    let data = this.signature.toDataURL();
    console.log(data.length);
    if (data.length > 100000) {
      console.log("the signature is too big");
      this.setState({ validationMsg: "the signature is too big" });
    } else {
      this.setState({ validationMsg: null });
      this.props.onDraw(data);
    }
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
        >
          <SignaturePad
            canvasProps={{
              style: {
                backgroundColor: "#e0e0e0",
                width: "480px",
                height: "96px",
                marginRight: "-8px"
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

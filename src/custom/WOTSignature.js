import React, { Component } from "react";
import SignaturePad from "react-signature-canvas";

import styles from "./../css/signature.css";
import WOTAppBar from "./WOTAppBar";
import { Grid } from "@material-ui/core";

class WOTSignature extends Component {
  constructor(props) {
    super(props);
    this.size = props.size == null ? "12" : props.size;
  }
  size = "12";
  state = { trimmedDataURL: null };
  sigPad = {};
  clear = () => {
    this.sigPad.clear();
  };
  trim = () => {
    this.setState({
      trimmedDataURL: this.sigPad.getTrimmedCanvas().toDataURL("image/png")
    });
  };
  render() {
    let { trimmedDataURL } = this.state;
    return (
      <Grid
        item
        xs={sizes[this.size].xs}
        sm={sizes[this.size].sm}
        md={sizes[this.size].md}
        lg={sizes[this.size].lg}
        xl={sizes[this.size].xl}
        item
      >
        <WOTAppBar>"Signature Header"</WOTAppBar>

        <SignaturePad
          canvasProps={{ width: 900, height: 200, className: "sig-canvas" }}
          ref={ref => {
            this.sigPad = ref;
          }}
        />
        <button className={styles.buttons} onClick={this.clear}>
          Clear
        </button>
        <button className={styles.buttons} onClick={this.trim}>
          Trim
        </button>
        {trimmedDataURL ? (
          <img className={styles.sigImage} src={trimmedDataURL} />
        ) : null}
      </Grid>
    );
  }
}

export default WOTSignature;

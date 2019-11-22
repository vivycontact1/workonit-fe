import React from "react";
import { StylesProvider, jssPreset } from "@material-ui/core/styles";

// Configure JSS
import { create } from "jss";
import rtl from "jss-rtl";
const jss = create({ plugins: [...jssPreset().plugins, rtl()] });

export default function RTL(props) {
  return <StylesProvider jss={jss}>{props.children}</StylesProvider>;
}

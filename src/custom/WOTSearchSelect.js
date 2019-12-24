import React, {Component} from "react";
import {Grid, TextField} from "@material-ui/core";
import Autocomplete from '@material-ui/lab/Autocomplete';
import sizes from "./../utils/sizes.json";


class WOTSearchSelect extends Component {

    constructor(props) {
        super(props);
        this.variant = props.variant == null ? "outlined" : props.variant;
        this.size = props.size == null ? "12" : props.size;
    }
    size = "12";
    variant = null;

    render() {

        return (
            <Grid
                item
                xs={sizes[this.size].xs}
                sm={sizes[this.size].sm}
                md={sizes[this.size].md}
                lg={sizes[this.size].lg}
                xl={sizes[this.size].xl}
                style={{ paddingTop: 5, paddingRight: 10 }}
            >
                <Autocomplete
                    options={this.props.data}
                    getOptionLabel={option => option.value}
                    style={{ marginRight: -5, marginLeft: 5 }}
                    onChange={(event, value) => this.props.onChange(value ? value.value : null)}
                    renderInput={params => (
                        <TextField {...params} required={this.props.required}
                                   label={this.props.label} variant={this.variant} fullWidth />
                    )}
                />
            </Grid>
        );
    }
}

export default WOTSearchSelect;

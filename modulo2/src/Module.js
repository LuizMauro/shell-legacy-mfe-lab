import React, { Component } from 'react';
import PropTypes from 'prop-types';
import App from './components/App';

class Module extends Component {
  render() {
    return <App moduleData={this.props.moduleData} />;
  }
}

Module.propTypes = {
  moduleData: PropTypes.object,
};

export default Module;

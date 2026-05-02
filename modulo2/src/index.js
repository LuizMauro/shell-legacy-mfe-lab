import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { render, unmountComponentAtNode } from 'react-dom';
import Module from './Module';
import ModuleConfig from './Module.json';
import ModuleData from '../ModuleData.json';

const [family, module] = ModuleConfig.namespace.split(/\./);

const Index = ({ moduleData, dev }) => {
  let basename = '/';
  if (moduleData && !dev) {
    basename = moduleData.basename;
  }

  return (
    <BrowserRouter basename={basename}>
      <Module moduleData={moduleData} />
    </BrowserRouter>
  );
};

if (window.fourAll) {
  console.log('Module is Running on Core');
  window.fourAll.module[family][module] = {
    load: (data) => {
      try {
        render(
          <Index moduleData={data} />,
          document.getElementById(ModuleConfig.id)
        );
      } catch (ex) {
        console.error(`Error on load module ${ModuleConfig.id}`, ex);
      }
    },
    unload: () => {
      try {
        unmountComponentAtNode(document.getElementById(ModuleConfig.id));
      } catch (ex) {
        console.error(`Error on unload module ${ModuleConfig.id}`, ex);
      }
    },
  };
} else {
  console.log('Module is Running Stand Alone');
  render(
    <Index moduleData={ModuleData} dev={true} />,
    document.getElementById(ModuleConfig.id)
  );
}

import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import Toast from './Toast';
import './toast.css';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <div style={{height: '200px'}}>
        <button onClick={() => setShow(true)} className="my-button">Show</button>
        <Toast show={show} onClose={() => setShow(false)} title="Saved" description="Your changes were saved" type="success" />
      </div>
    );
  }
};

export const ErrorShort: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (<div style={{height: '200px'}}>
        <button onClick={() => setShow(true)} className="my-button">Show</button>
        <Toast show={show} onClose={() => setShow(false)} title="Error" description="Problem with saving" duration={1500} type="error" />
      </div>
      );
  }
};

export const Message: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <div style={{height: '200px'}}>
        <button onClick={() => setShow(true)} className="my-button">Show</button>
        <Toast show={show} onClose={() => setShow(false)} title="Message" description="Please check your input" type="info" />
      </div>
    );
  }
};

export const Warning: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <div style={{height: '200px'}}>
        <button onClick={() => setShow(true)} className="my-button">Show</button>
        <Toast show={show} onClose={() => setShow(false)} title="Warning" description="Something went wrong." type="warning" />
      </div>
    );
  }
};
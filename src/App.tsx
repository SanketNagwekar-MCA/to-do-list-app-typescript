import { Button, Drawer, Form, List, Typography } from "antd";
import FormItem from "./components/form-item/FormItem";

import { useState } from "react";
import ListItem from "./components/list-item/ListItem";

const { Title } = Typography;

export interface TodoItem {
  title?: string;
  description?: string;
  dueDate?: unknown;
}

const App = () => {
  const [open, setOpen] = useState(false);
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [form] = Form.useForm();

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const onFinish = (values: TodoItem) => {
    setTodos((prev) => [...prev, values]);
    form.resetFields();
    onClose();
  };

  const onFinishFailed = (errorInfo: unknown) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div>
      <Title>To-Do List App</Title>
      <div className="add-task">
        <Button type="primary" onClick={showDrawer}>
          Add Task
        </Button>
      </div>
      <Drawer
        title="Add Task"
        closable={{ "aria-label": "Close Button" }}
        onClose={onClose}
        open={open}
      >
        <Form
          name="basic"
          form={form}
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <FormItem onClose={onClose} />
        </Form>
      </Drawer>
      <List
        itemLayout="horizontal"
        dataSource={todos}
        renderItem={(item) => <ListItem title={item.title ?? ""} />}
      />
    </div>
  );
};

export default App;

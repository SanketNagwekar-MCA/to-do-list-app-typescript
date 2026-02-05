import AddTaskForm from "./components/add-task-form/AddTaskForm";
import { Button, Drawer, Form, List, Typography } from "antd";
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
        footer={
          <div className="drawer-footer">
            <Button onClick={onClose}>Cancel</Button>
            <Button type="primary" onClick={() => form.submit()}>
              Add
            </Button>
          </div>
        }
      >
        <AddTaskForm
          form={form}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        />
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

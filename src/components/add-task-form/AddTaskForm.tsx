import { DatePicker, Form, Input } from "antd";
import type { FormInstance } from "antd";
import type { TodoItem } from "../../App";

interface AddTaskFormProps {
  form: FormInstance;
  onFinish: (values: TodoItem) => void;
  onFinishFailed: (errorInfo: unknown) => void;
}

const AddTaskForm = ({ form, onFinish, onFinishFailed }: AddTaskFormProps) => {
  return (
    <Form
      name="basic"
      form={form}
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      className="add-task-form"
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Form.Item
        layout="vertical"
        label="Title"
        name="title"
        rules={[{ required: true, message: "Please input your title!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item layout="vertical" label="Description" name="description">
        <Input.TextArea />
      </Form.Item>

      <Form.Item layout="vertical" label="Due Date" name="dueDate">
        <DatePicker format="DD-MM-YYYY" />
      </Form.Item>
    </Form>
  );
};

export default AddTaskForm;

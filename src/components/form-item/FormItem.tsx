import { Button, DatePicker, Form, Input } from "antd";

const FormItem = ({ onClose }: { onClose: () => void }) => {
  return (
    <div>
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
        <DatePicker />
      </Form.Item>

      <Form.Item label={null}>
        <Button color="red" variant="solid" onClick={onClose}>
          Cancel
        </Button>
        <Button type="primary" htmlType="submit">
          Add
        </Button>
      </Form.Item>
    </div>
  );
};

export default FormItem;

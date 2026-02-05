import { Button, List } from "antd";

interface ListItem {
  title: string;
}

const ListItem = (props: ListItem) => {
  return (
    <div>
      <List.Item>
        <List.Item.Meta
          title={<a href="https://ant.design">{props.title}</a>}
        />
        <Button color="yellow" variant="solid">
          Edit
        </Button>
        <Button color="red" variant="solid">
          Delete
        </Button>
      </List.Item>
    </div>
  );
};

export default ListItem;

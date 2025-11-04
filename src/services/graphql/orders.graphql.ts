import { gql } from '@apollo/client';

export const GET_ALL_ORDERS = gql`
  query FindAllOrders {
    findAllOrders {
      _id
      staff {
        _id
        firstName
        lastName
      }
      table {
        _id
        number
      }
      status
      totalPrice
      paymentMethod
      created
      updated
    }
  }
`;

export const GET_ORDER_BY_ID = gql`
  query FindOneOrder($id: String!) {
    findOneOrder(id: $id) {
      _id
      staff {
        _id
        firstName
        lastName
      }
      table {
        _id
        number
        name
      }
      status
      totalPrice
      paymentMethod
      created
      updated
      completed
    }
  }
`;

export const GET_ALL_ORDER_DISHES = gql`
  query FindAllOrderDishes {
    findAllOrderDishes {
      _id
      order {
        _id
      }
      dish {
        _id
        title
      }
      staff {
        _id
        firstName
        lastName
      }
      status
      quantity
      price
      paymentMethod
      created
      updated
    }
  }
`;

export const GET_ALL_DISHES = gql`
  query FindAllDishes {
    findAllDishes {
      _id
      title
      description
      price
      photo
      status
      menu {
        _id
      }
    }
  }
`;

export const GET_ALL_TABLES = gql`
  query FindAllTables {
    findAllTables {
      _id
      number
      name
      section
      capacity
      status
      assignedWaiterId
    }
  }
`;

export const GET_ALL_STAFF = gql`
  query FindAllStaff {
    findAllStaff {
      _id
      firstName
      lastName
      position
      status
    }
  }
`;

export const CREATE_ORDER = gql`
  mutation CreateOrder($createOrderInput: CreateOrderInput!) {
    createOrder(createOrderInput: $createOrderInput) {
      _id
      staff {
        _id
      }
      table {
        _id
      }
      status
      totalPrice
      paymentMethod
      created
    }
  }
`;

export const UPDATE_ORDER = gql`
  mutation UpdateOrder($id: String!, $updateOrderInput: UpdateOrderInput!) {
    updateOrder(id: $id, updateOrderInput: $updateOrderInput) {
      _id
      staff {
        _id
        firstName
        lastName
      }
      table {
        _id
        number
        name
      }
      status
      totalPrice
      paymentMethod
      updated
    }
  }
`;

export const DELETE_ORDER = gql`
  mutation RemoveOrder($id: String!) {
    removeOrder(id: $id) {
      _id
    }
  }
`;

export const CREATE_ORDER_DISH = gql`
  mutation CreateOrderDish($createOrderDishInput: CreateOrderDishInput!) {
    createOrderDish(createOrderDishInput: $createOrderDishInput) {
      _id
      order {
        _id
      }
      dish {
        _id
      }
      quantity
      price
      status
    }
  }
`;

export const UPDATE_ORDER_DISH = gql`
  mutation UpdateOrderDish($id: String!, $updateOrderDishInput: UpdateOrderDishInput!) {
    updateOrderDish(id: $id, updateOrderDishInput: $updateOrderDishInput) {
      _id
      status
      quantity
      price
    }
  }
`;

export const DELETE_ORDER_DISH = gql`
  mutation RemoveOrderDish($id: String!) {
    removeOrderDish(id: $id) {
      _id
    }
  }
`;

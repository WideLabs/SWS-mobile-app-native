import createDataContext from "./createDataContext";

const orderReducer = (state, action) => {
  switch (action.type) {
    case "remove":
      return {
        id_customer_order: "",
        id_column_order: "",
        id_takt: "",
        quantity: null,
        order_no: null,
        id_blind: null,
        piece_number: null,
      };
    case "add":
      return {
        id_customer_order: action.payload.id_customer_order,
        id_column_order: action.payload.id_column_order,
        id_takt: action.payload.id_takt,
        quantity: action.payload.quantity,
        order_no: action.payload.order_no,
      };

    case "updatePieceNumber":
      return {
        ...state,
        piece_number: action.payload,
      };

    case "updateBlindId":
      return {
        ...state,
        id_blind: action.payload,
      };

    default:
      return state;
  }
};

const add = (dispatch) => {
  return ({
    id_customer_order,
    id_column_order,
    id_takt,
    quantity,
    order_no,
  }) => {
    dispatch({
      type: "add",
      payload: {
        id_customer_order: id_customer_order,
        id_column_order: id_column_order,
        id_takt: id_takt,
        quantity: quantity,
        order_no: order_no,
      },
    });
  };
};

const addBlindId = (dispatch) => {
  return (id_blind) => {
    dispatch({
      type: "updateBlindId",
      payload: id_blind,
    });
  };
};

const addPieceNumber = (dispatch) => {
  return (piece_number) => {
    dispatch({
      type: "updatePieceNumber",
      payload: piece_number,
    });
  };
};

const remove = (dispatch) => {
  return () => {
    dispatch({ type: "remove" });
  };
};

export const { Provider, Context } = createDataContext(
  orderReducer,
  { add, remove, addPieceNumber, addBlindId },
  {
    id_customer_order: "",
    id_column_order: "",
    id_takt: "",
    quantity: null,
    order_no: null,
    id_blind: null,
    piece_number: null,
  }
);

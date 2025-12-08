import { RootState } from "@/redux/store";
import { createSlice } from "@reduxjs/toolkit";
import _ from "lodash";

export type CrudState = {
  record?: unknown;
  recordId?: number;
};

export const initialState: { crudItem: CrudState } = {
  crudItem: {
    record: undefined,
    recordId: undefined,
  },
};

const crudSlice = createSlice({
  name: "crud",
  initialState,
  reducers: {
    setCrudStateItem: (state, action) => {
      if (typeof action.payload === "object") {
        state.crudItem = _.mergeWith(
          state.crudItem,
          action.payload,

          (objValue, srcValue) => {
            if (_.isArray(objValue)) {
              return srcValue;
            }
          },
        );
      } else {
        console.log("payload is not an object");
      }
    },

    clearCrudStateItem: (state) => {
      state.crudItem = initialState.crudItem;
    },
  },
});

export const { setCrudStateItem, clearCrudStateItem } = crudSlice.actions;

export const selectCrudData = (state: RootState): CrudState => {
  return state.crud.crudItem;
};

export default crudSlice.reducer;

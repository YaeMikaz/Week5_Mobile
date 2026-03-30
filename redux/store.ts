import {legacy_createStore as createStore, combineReducers} from 'redux';
import CountReducer from './countReducer';

export type RootState = {
    count: {
        count:number;
    }
};

const rootReducer = combineReducers({
    count: CountReducer
});

export const store = createStore(rootReducer);
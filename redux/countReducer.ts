const intialState = {
    count: 0,
};

export default (state = intialState, action: { type: string }) => {
    switch (action.type) {
        case 'INCREASE':
            return {
                ...state,
                count: state.count + 1,
            };
        case 'DECREASE':
            return {
                ...state,
                count: state.count - 1,
            };
        default:
            return state;
    }
};
const initialState = {
    error: null,
    loading: false,
    data: null
}

export const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'FETCH_DATA_START':
            return {
                ...state, loading: true, error: null
            }
        case 'FETCH_DATA_SUCCESS':
                return {
                    ...state, loading: false, data: action.payload
                }
        case 'FETCH_DATA_ERROR':
                return {
                        ...state, loading: false, error: action.payload
                    }
        default:
                return state;
    }
}
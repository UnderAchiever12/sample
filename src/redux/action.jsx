export const fetchData = () => {
    return async (dispatch) => {
        dispatch({
            type: 'FETCH_DATA_START'
        });
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
            const data = await response.json();

            dispatch({
                type: 'FETCH_DATA_SUCCESS',
                payload: data
            });
        } catch (e) {
            dispatch({
                type: 'FETCH_DATA_ERROR',
                payload: e.message
            })
        }
    }
}
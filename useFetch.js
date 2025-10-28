import { useState, useEffect } from "react";
const useFetch = (url) => {

    const [data, setData] = useState(null);
    const [isPending, setPending] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        setTimeout(() => {
            fetch(url)
        .then(res => {
            if(!res.ok){
                throw Error('could not fetch the data for that resource');
            }
            return res.json();
        })
        .then(data => {
            setData(data);
            setPending(false);
        })
        .catch(err => {
            setPending(false);
            setErrorMessage('could not fetch the data for that resource');
        })
        }, 1000)
    }, [url]);
    return {data, isPending, errorMessage};
}
export default useFetch;
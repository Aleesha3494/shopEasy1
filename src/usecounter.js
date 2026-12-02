import { useState } from 'react';

function useCounter() {
    const [counter, setCount] = useState(0);

    function increase() {
        setCount(counter + 1);
    }

    function decrease() {
        setCount(counter - 1);
    }
    return [counter, increase, decrease];
}

export default useCounter; 
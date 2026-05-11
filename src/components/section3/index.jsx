import Sec3Main from "./sec3Main"
import Section3Header from "./text"
import { useState } from "react";

export default function Section3({ addToCart }) {
    const [state, setState] = useState('all');

    return (
        <>
            <Section3Header state={state} setState={setState} />
            <Sec3Main state={state} addToCart={addToCart} />
        </>
    );
}
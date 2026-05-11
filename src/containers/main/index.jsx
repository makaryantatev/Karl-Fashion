import Section2 from "../../components/section2";
import Section3 from "../../components/section3";
import Section4 from "../../components/section4";

export default function Main({ menu, addToCart }) {
    return (
        <main>
            <Section2 menu={menu} />
            <Section3 addToCart={addToCart} />
            <Section4 />
        </main>
    )
}

export const Greet = ({ one, two }) => {
    return (
        <>
            <h2>Test {one}, {two}! h2</h2>
        </>
    );
};

export default function Greeting(prop) {
    return <Greet {...prop} />
};
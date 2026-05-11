import '../../assets/css/section3.css';

export default function Section3Header({ state, setState }) {
    return (
        <div className='sc3-div1'>
            <h1>New Arrivals</h1>
            <div>
                <p onClick={() => setState('all')} style={{ color: state === 'all' ? 'black' : 'grey' }}>all</p>
                <p onClick={() => setState('woman')} style={{ color: state === 'woman' ? 'black' : 'grey' }}>woman</p>
                <p onClick={() => setState('man')} style={{ color: state === 'man' ? 'black' : 'grey' }}>man</p>
                <p onClick={() => setState('accessories')} style={{ color: state === 'accessories' ? 'black' : 'grey' }}>accessories</p>
                <p onClick={() => setState('shoese')} style={{ color: state === 'shoese' ? 'black' : 'grey' }}>shoese</p>
                <p onClick={() => setState('kids')} style={{ color: state === 'kids' ? 'black' : 'grey' }}>kids</p>
            </div>
        </div>
    )
}
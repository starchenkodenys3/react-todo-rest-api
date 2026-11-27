const ButtonComponent = ({ text, type = 'button', ...rest }) => { 
    return (
        <button type={type} {...rest}>{text}</button>
    );
}

export default ButtonComponent;
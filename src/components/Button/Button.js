const Button = ({ text, type = 'button', ...rest }) => { 
    return (
        <button type={type} {...rest}>{text}</button>
    );
}

export default Button;
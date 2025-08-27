function Button(props) {
  return (
    <button
      className={`${props.className} border-2 px-4 py-2 text-white hover:cursor-pointer hover:bg-white`}
      onClick={props.handleClick}
    >
      {props.text}
    </button>
  );
}

export default Button;

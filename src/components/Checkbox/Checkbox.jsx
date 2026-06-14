
export const CheckBox = ({
  name,
  id,
  className,
  children
}) => {
  return (
    <>
      <div
        className={`flex gap-4 items-center ${className ? className : ""}`}
      >
        <input
          type="checkbox"
          name={name}
          id={id}
          checked={true}
          readOnly
          className="w-6 h-6 bg-inherit focus:ring-0 focus:ring-offset-0 focus-within:ring-0 cursor-pointer bg-cover border-0 bg-checkbox checked:bg-check-filled checked:bg-inherit checked:bg-cover"
        />
        {children}
      </div>
    </>
  );
};



export const CheckBtn = ({
  name,
  id
}) => {
  return (
    <input
      type="checkbox"
      name={name}
      id={id}
      className="w-6 h-6 bg-inherit focus:ring-0 focus:ring-offset-0 focus-within:ring-0 cursor-pointer bg-cover border-0 bg-checkbox checked:bg-check-filled checked:bg-inherit checked:bg-cover"
    />
  )
}

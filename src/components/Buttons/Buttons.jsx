import Link from "next/link";

const Button = ({
    children,
    type,
    onClick,
    disabled,
    className,
    pathName,
    buttonStyle,
}) => {
    const buttonClasses = `uppercase inline-block md:text-xs text-lg font-medium leading-[18px] tracking-[1.2px] duration-100 rounded-sm ${buttonStyle} ${className}`;

    if (type) {
        return (
            <button
                type={type}
                onClick={onClick}
                disabled={disabled}
                className={buttonClasses}
            >
                {children}
            </button>
        );
    } else {
        return (
            <Link href={pathName} className={buttonClasses}>
                {children}
            </Link>
        );
    }
};

export const GreenButton = (props) => {
    let disabled = props.disabled
    return (
        <Button
        onClick={props.onClick}
            {...props}
            buttonStyle={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 text-sm text-center text-white ${disabled ? 'disabled:bg-moss-10 disabled:text-moss-20' : ''}`}
        />
    );
};

export const BlackButton = (props) => {
    let disabled = props.disabled
    return (
        <Button
            {...props}
            buttonStyle={`bg-[#333333] hover:bg-[#1A1A1A] text-white ${disabled ? 'disabled:bg-[#E3F2DA] disabled:text-[#B7B7B7]' : ''}`}
        />
    );
};

export const WhiteButton = (props) => {
    let disabled = props.disabled
    return (
        <Button
            {...props}
            buttonStyle={`border border-white bg-transparent hover:bg-[#1A1A1A] hover:border-[#1A1A1A] text-white hover:text-white ${disabled
                    ? "disabled:bg-[#BFBFC0] disabled:text-[#DFDFE0] disabled:border-[#BFBFC0]"
                    : ""
                }`}
        />
    );
};

export const WhiteBlackbtn = (props) => {
    let disabled = props.disabled;
    return (
        <Button
            {...props}
            buttonStyle={`border border-[#1A1A1A] bg-transparent hover:bg-[#1A1A1A] hover:border-[#1A1A1A] text-[#1A1A1A] hover:text-white ${disabled
                    ? "disabled:bg-[#BFBFC0] disabled:text-[#DFDFE0] disabled:border-[#BFBFC0]"
                    : ""
                }`}
        />
    );
};

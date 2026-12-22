import { RegisterOptions, UseFormRegister } from 'react-hook-form'

interface InputProps{
    type: string;
    placeholder: string;
    name: string;
    register: UseFormRegister<any>;
    error?: string;
    rules?: RegisterOptions;
    minLenght?: any;
    maxLength?: any;
    value?: any;
    onChange?: any;
    min?: number;
    max?: number;
}

export function Input({name, placeholder, type, register, rules, error, maxLength, value, onChange, min, max } : InputProps){
    return(
        <div>
            <input
                className="w-full border-2 rounded-md h-11 px-2"
                placeholder={placeholder}
                type={type}
                {...register(name, rules)}
                id={name}
                maxLength={maxLength}
                value={value}
                onChange={onChange}
                min={min}
                max={max}
            />
            {error && <p className='my-1 text-red-500'>{error}</p>}
        </div>
    )
}
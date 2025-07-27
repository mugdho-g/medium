import { ChangeEvent, memo } from "react";


interface LabeledInputType {
  label: string;
  placeholder: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}
const LabeledInput = ({ label, onChange, placeholder, type = "text", id }: { label: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder: string; type?: string; id?: string }) => {
  return (
    <div className="mb-4">
      <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        className="bg-gray-50 border border-gray-300  text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5  text-black "
        placeholder={placeholder}
        required
        onChange={onChange}
      />
    </div>
  );
};

export default memo(LabeledInput);

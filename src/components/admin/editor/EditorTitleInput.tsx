interface EditorTitleInputProps {
  value: string;
  onChange: (val: string) => void;
}

const EditorTitleInput = ({ value, onChange }: EditorTitleInputProps) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Enter blog title…"
      className="w-full bg-transparent font-heading text-3xl md:text-4xl font-bold text-foreground placeholder:text-muted-foreground/50 outline-none border-none py-2"
    />
  );
};

export default EditorTitleInput;

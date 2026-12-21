import { useEffect, useRef } from 'react';
import { Bold, Italic, Underline, List, ListOrdered, Heading2, Heading3, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';

export default function RichTextEditor({ value = '', onChange }) {
    const editorRef = useRef(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== value) {
            editorRef.current.innerHTML = value || '';
        }
    }, [value]);

    const exec = (command, arg = null) => {
        document.execCommand(command, false, arg);
        if (editorRef.current) {
            onChange(editorRef.current.innerHTML);
        }
    };

    const addLink = () => {
        const url = prompt('Enter URL:');
        if (url) exec('createLink', url);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            if (editorRef.current) {
                editorRef.current.focus();
                exec(
                    'insertHTML',
                    `<img src="${reader.result}" alt="" style="max-width:100%;height:auto;border-radius:8px;margin:12px 0;" />`
                );
            }
        };
        reader.readAsDataURL(file);
        e.target.value = '';
    };

    return (
        <div className="border border-slate-300 rounded-lg overflow-hidden bg-white">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 px-2.5 py-2 bg-slate-50 border-b border-slate-200">
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('bold')} title="Bold" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <Bold className="w-4 h-4" />
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('italic')} title="Italic" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <Italic className="w-4 h-4" />
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('underline')} title="Underline" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <Underline className="w-4 h-4" />
                </button>
                <span className="w-px h-5 bg-slate-300 mx-1" />
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('formatBlock', '<h2>')} title="Heading 2" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <Heading2 className="w-4 h-4" />
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('formatBlock', '<h3>')} title="Heading 3" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <Heading3 className="w-4 h-4" />
                </button>
                <span className="w-px h-5 bg-slate-300 mx-1" />
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('insertUnorderedList')} title="Bullet List" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <List className="w-4 h-4" />
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('insertOrderedList')} title="Numbered List" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <ListOrdered className="w-4 h-4" />
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={addLink} title="Insert Link" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <LinkIcon className="w-4 h-4" />
                </button>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => fileInputRef.current?.click()} title="Insert Image" className="p-1.5 rounded hover:bg-slate-200 text-slate-700 cursor-pointer">
                    <ImageIcon className="w-4 h-4" />
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                />
            </div>

            {/* Editable Area */}
            <div
                ref={editorRef}
                contentEditable
                onInput={() => editorRef.current && onChange(editorRef.current.innerHTML)}
                className="rich-content min-h-[220px] max-h-[400px] overflow-y-auto p-4 text-sm text-slate-800 focus:outline-none"
            />
        </div>
    );
}

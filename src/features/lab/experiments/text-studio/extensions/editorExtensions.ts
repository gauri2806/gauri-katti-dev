import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import FontFamily from "@tiptap/extension-font-family";
import TextAlign from "@tiptap/extension-text-align";
import { Extension } from "@tiptap/core";


const FontSize = Extension.create({
    name: "fontSize",

    addGlobalAttributes() {
        return [
            {
                types: ["textStyle"],

                attributes: {
                    fontSize: {
                        default: null,

                        parseHTML: (element) =>
                            element.style.fontSize || null,

                        renderHTML: (attributes) => {
                            if (!attributes.fontSize) {
                                return {};
                            }

                            return {
                                style: `font-size: ${attributes.fontSize}`,
                            };
                        },
                    },
                },
            },
        ];
    },
});

export const editorExtensions = [
    StarterKit.configure({
        heading: {
            levels: [1, 2, 3],
        },
    }),

    Placeholder.configure({
        placeholder: "Start writing something...",
    }),

    TextStyle,
    FontSize,
    Color,
    Highlight.configure({
        multicolor: true,
    }),

    FontFamily,

    TextAlign.configure({
        types: ["heading", "paragraph"],
    }),
];

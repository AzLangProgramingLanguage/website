
export interface CodeExample {
    title: string;
    code: string;
    explanation: string;
    highlight: string;
}

export interface CodeExamples {
    enum: CodeExample;
    types: CodeExample;
    switch: CodeExample;

}
export interface BlogPost {
    id: string;
    title: string;
    image: string;
    titleImage: string;
    titleImageAlt: string;
    slug: string;
    description: string;
    content: string;
    created_at: string;
    updated_at: string;
}

export type ActiveTab = keyof CodeExamples;

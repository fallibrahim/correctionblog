import { parse } from 'path';
import  {articles} from '../../data';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const generateMetadata = async ({params} : {params : Promise<{id : string}>}) : Promise<Metadata> => {
    const { id} = await params;
    const article = articles.find(async elem => elem.id === parseInt(id));
    return {
        title : article?.title,
        description : article?.description
    }
};
export default async function  ArticlePage({params} : {params : Promise<{id : string}>}) {
    const {id} = await params;
    const article = articles.find(async elem => elem.id === parseInt(id));

    if(parseInt(id) > articles.length){
        notFound()
    }
    return (
        <>
        {article && 
            <div style={{padding : "1rem"}}>
              <h2>{article.title} le {article.date} par {article.author}</h2>
                <p>{article.description}</p>
            </div>
        }
        </>
    )
}
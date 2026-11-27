type ApiParams = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  query?: Record<string, string | number | boolean>;
  body?: Record<string, unknown>;
  headers?: Record<string, string>;
};
export default async function fetchApi({
    method , 
    path,
    query,
    body,
    headers
}: ApiParams){
    
    try{
        // url formed
        let url = path
        if(query){
            let q = new URLSearchParams({...(Object.fromEntries(
                Object.entries(query ??  {}).map(([k,v])=>[k,String(v)])
            ))}).toString()
            url += "?" + q
        }

        // option formed
        const options: Record<string, any> = {}
        if(body){
            options.body = JSON.stringify(body ?? {})
        }
        options.method = method
        options.headers = {
            "Content-Type": "application/json",
            accept: "application/json",
        };

        if(headers?.authorization){
            options.headers["Authorization"] = `Bearer ${headers.authorization}`
        }
    
        const response = await fetch(url,options)

        if(!response.ok){
            return {
                success: false,
                message: "une erreur inconnue est survenue"
            }
        }
        const data = await response.json()
        return data
    }
    catch(err){

        console.log(err)
        return{
            success: false,
            message: "nous n'avons pas pu contacter le serveur"
        }
    }
    
    
}

import request from "../models/request.js";
async function addURL(req, res) 
{
    const {url}=req.body;

    if(!url)
    {
        return res.status(400).json({error:"URL is required"});
    }
    request.create({
        userID:req.user.id,
        url:url.trim()
    });
}
export {addURL};
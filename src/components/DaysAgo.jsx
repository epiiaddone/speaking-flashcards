

export default function DaysAgo(lesson) {

    const ej_saved = JSON.parse(localStorage.getItem(`flashcardScore:${lesson}:ej`) ?? "null");
    const je_saved = JSON.parse(localStorage.getItem(`flashcardScore:${lesson}:je`) ?? "null");

    let saved;
    if(ej_saved !=null && je_saved !=null){
        saved = new Date(ej_saved.completedAt).getTime() > new Date(je_saved.completedAt).getTime()
        ? ej_saved : je_saved
    }else if(ej_saved !=null){
        saved = ej_saved;
    }else if(je_saved !=null){
        saved = je_saved
    }else{
        saved = null;
    }

    const daysAgo = saved
                        ? Math.floor(
                            (Date.now() - new Date(saved.completedAt).getTime()) /
                                (1000 * 60 * 60 * 24)
                            )
                        : null;

    return(
        <>
            {saved &&
                <div>
                    Last Reviewed: 
                 {` ${daysAgo} day${daysAgo === 1 ? "" : "s"} ago`}
                 </div>
                }        
        </>
    )
}
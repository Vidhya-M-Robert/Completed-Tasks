function countdown(targetDate){
    const target = new Date(targetDate).getTime();
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const diff = target-now;

        if(diff <= 0){
            console.log("Countdown Finished");
            clearInterval(timer);
            return;
        }
        const days = Math.floor(diff / (1000*60*60*24));
        const minutes = Math.floor(diff % (1000*60*60*24) / (1000*60*60));
        const hours = Math.floor(diff % (1000*60*60) / (1000*60));
        const seconds = Math.floor(diff % (1000*60) / (1000));

        console.log(`${days}d ${hours}h ${minutes}m ${seconds}s`);

    },1000)
    return timer
}
countdown("2025-11-01");
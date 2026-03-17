function startTimer() {
  const start = Date.now();

  return () => {
    const end = Date.now();
    console.log("Execution time:", (end - start) / 1000, "seconds");
  };
}

module.exports = startTimer;

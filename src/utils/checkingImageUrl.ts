const isLikelyImageUrl = function (url: string) {
    return /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif|avif|svg)(?:[?#].*)?$/i.test(
        url
    );
};

export { isLikelyImageUrl };
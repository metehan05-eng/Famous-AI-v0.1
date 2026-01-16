// Data Fetcher Utility for Famous AI
// Fetches real data from various APIs for fame score calculation

import fetch from 'node-fetch';

// NewsAPI - Get news sentiment for a celebrity
export async function getNewsSentiment(celebrityName) {
  const apiKey = process.env.NEWSAPI_KEY;
  if (!apiKey) return { sentiment: 0, count: 0 };

  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q="${celebrityName}"&sortBy=publishedAt&apiKey=${apiKey}`
    );
    const data = await response.json();

    if (data.status === 'ok') {
      // Simple sentiment analysis (in real app, use proper NLP)
      const positiveWords = ['success', 'award', 'hit', 'popular', 'amazing'];
      const negativeWords = ['scandal', 'controversy', 'arrest', 'failure', 'bad'];

      let sentiment = 0;
      data.articles.forEach(article => {
        const text = (article.title + ' ' + article.description).toLowerCase();
        positiveWords.forEach(word => {
          if (text.includes(word)) sentiment += 1;
        });
        negativeWords.forEach(word => {
          if (text.includes(word)) sentiment -= 1;
        });
      });

      return {
        sentiment: Math.max(-10, Math.min(10, sentiment)),
        count: data.articles.length
      };
    }
  } catch (error) {
    console.error('NewsAPI error:', error);
  }

  return { sentiment: 0, count: 0 };
}

// Twitter API - Get social media mentions
export async function getTwitterMentions(celebrityName) {
  const bearerToken = process.env.TWITTER_BEARER_TOKEN;
  if (!bearerToken) return { mentions: 0, sentiment: 0 };

  try {
    const response = await fetch(
      `https://api.twitter.com/2/tweets/search/recent?query="${celebrityName}"&max_results=100`,
      {
        headers: {
          'Authorization': `Bearer ${bearerToken}`
        }
      }
    );
    const data = await response.json();

    if (data.data) {
      return {
        mentions: data.data.length,
        sentiment: 0 // Would need NLP analysis
      };
    }
  } catch (error) {
    console.error('Twitter API error:', error);
  }

  return { mentions: 0, sentiment: 0 };
}

// TMDB API - Get recent movie/TV releases
export async function getRecentReleases(celebrityName) {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) return { releases: 0 };

  try {
    // First search for person
    const searchResponse = await fetch(
      `https://api.themoviedb.org/3/search/person?api_key=${apiKey}&query=${encodeURIComponent(celebrityName)}`
    );
    const searchData = await searchResponse.json();

    if (searchData.results && searchData.results.length > 0) {
      const personId = searchData.results[0].id;

      // Get movie credits
      const creditsResponse = await fetch(
        `https://api.themoviedb.org/3/person/${personId}/movie_credits?api_key=${apiKey}`
      );
      const creditsData = await creditsResponse.json();

      // Count recent releases (last 30 days)
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      let recentReleases = 0;
      creditsData.cast.forEach(movie => {
        if (movie.release_date && new Date(movie.release_date) > thirtyDaysAgo) {
          recentReleases++;
        }
      });

      return { releases: recentReleases };
    }
  } catch (error) {
    console.error('TMDB API error:', error);
  }

  return { releases: 0 };
}

// Google Trends - Get interest over time
export async function getGoogleTrends(celebrityName) {
  // Note: Google Trends doesn't have a public API
  // This would require unofficial methods or alternative services
  // For demo, return mock data
  return {
    trendIndex: Math.floor(Math.random() * 100),
    isRising: Math.random() > 0.5
  };
}

// Combined data fetcher
export async function fetchCelebrityData(celebrityName) {
  const [newsData, twitterData, releasesData, trendsData] = await Promise.all([
    getNewsSentiment(celebrityName),
    getTwitterMentions(celebrityName),
    getRecentReleases(celebrityName),
    getGoogleTrends(celebrityName)
  ]);

  return {
    name: celebrityName,
    newsSentiment: newsData.sentiment,
    newsCount: newsData.count,
    socialMentions: twitterData.mentions,
    socialSentiment: twitterData.sentiment,
    recentReleases: releasesData.releases,
    trendIndex: trendsData.trendIndex,
    isRising: trendsData.isRising,
    timestamp: new Date().toISOString()
  };
}

// Calculate fame score change based on data
export function calculateScoreChange(currentScore, data) {
  let change = 0;

  // News impact (sentiment * article count)
  change += data.newsSentiment * Math.sqrt(data.newsCount) * 0.5;

  // Social media impact
  change += data.socialMentions * 0.1;

  // Media releases impact
  change += data.recentReleases * 3;

  // Trend impact
  change += data.trendIndex * 0.2;

  // Random variation (±15%)
  change *= (0.85 + Math.random() * 0.3);

  // Ensure within bounds
  const newScore = Math.max(0, Math.min(1000, currentScore + change));

  return {
    oldScore: currentScore,
    newScore: Math.round(newScore),
    change: Math.round(change * 100) / 100
  };
}
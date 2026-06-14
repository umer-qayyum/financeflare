import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedPosts } from '@/components/home/FeaturedPosts'
import { CategoriesSection } from '@/components/home/CategoriesSection'
import { LatestPosts } from '@/components/home/LatestPosts'
import { TrendingSection } from '@/components/home/TrendingSection'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { HeaderAd } from '@/components/ads/HeaderAd'
import {
  getFeaturedPosts,
  getPosts,
  getCategories,
  getTrendingPosts,
} from '@/lib/contentful/queries'

export const metadata: Metadata = {
  title: 'FinanceFlare — Expert Finance & Crypto Insights',
  description:
    'Expert insights on finance, crypto, online earning, jobs, and business guides. Your guide to financial freedom.',
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL,
  },
}

export default async function HomePage() {
  const [featuredPosts, latestResult, categories, trendingPosts] = await Promise.all([
    getFeaturedPosts(3),
    getPosts({ page: 1, limit: 6 }),
    getCategories(),
    getTrendingPosts(5),
  ])

  const heroPost = featuredPosts[0]
  const secondaryFeatured = featuredPosts.slice(1, 3)

  return (
    <div className="pt-16">
      <HeaderAd />
      {heroPost && <HeroSection post={heroPost} />}
      {secondaryFeatured.length > 0 && <FeaturedPosts posts={secondaryFeatured} />}
      {categories.length > 0 && <CategoriesSection categories={categories} />}
      <LatestPosts posts={latestResult.posts} />
      {trendingPosts.length > 0 && <TrendingSection posts={trendingPosts} />}
      <NewsletterSection />
    </div>
  )
}

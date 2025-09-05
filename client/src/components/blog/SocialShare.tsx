import { useState } from "react";
import { Share2, Facebook, Twitter, Linkedin, MessageCircle, Link2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface SocialShareProps {
  url: string;
  title: string;
  description: string;
}

export default function SocialShare({ url, title, description }: SocialShareProps) {
  const [copied, setCopied] = useState(false);
  
  const fullUrl = `https://shecalculator.com${url}`;
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);
  const encodedUrl = encodeURIComponent(fullUrl);

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = fullUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: description,
          url: fullUrl,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  const shareButtons = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: shareUrls.facebook,
      color: 'bg-blue-600 hover:bg-blue-700 text-white',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: shareUrls.twitter,
      color: 'bg-sky-500 hover:bg-sky-600 text-white',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: shareUrls.linkedin,
      color: 'bg-blue-700 hover:bg-blue-800 text-white',
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: shareUrls.whatsapp,
      color: 'bg-green-600 hover:bg-green-700 text-white',
    },
  ];

  return (
    <Card className="bg-gray-50 dark:bg-gray-800">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <Share2 size={20} className="mr-2 text-gray-600 dark:text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Share this article
          </h3>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {/* Native Share Button (for mobile devices) */}
          {typeof navigator !== 'undefined' && navigator.share && (
            <Button
              onClick={handleNativeShare}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Share2 size={16} />
              Share
            </Button>
          )}

          {/* Social Platform Buttons */}
          {shareButtons.map((platform) => (
            <Button
              key={platform.name}
              onClick={() => window.open(platform.url, '_blank', 'width=600,height=400')}
              size="sm"
              className={`flex items-center gap-2 ${platform.color}`}
              aria-label={`Share on ${platform.name}`}
            >
              <platform.icon size={16} />
              <span className="hidden sm:inline">{platform.name}</span>
            </Button>
          ))}

          {/* Copy Link Button */}
          <Button
            onClick={handleCopyLink}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
            aria-label="Copy link"
          >
            {copied ? (
              <>
                <Check size={16} className="text-green-600" />
                <span className="hidden sm:inline text-green-600">Copied!</span>
              </>
            ) : (
              <>
                <Link2 size={16} />
                <span className="hidden sm:inline">Copy Link</span>
              </>
            )}
          </Button>
        </div>

        {/* Share Statistics (Optional - for future implementation) */}
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
          Help others discover this article by sharing it with your network.
        </p>
      </CardContent>
    </Card>
  );
}
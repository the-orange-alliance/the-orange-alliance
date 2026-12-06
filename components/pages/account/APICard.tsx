import { IconButton, Link, Stack, Tooltip, Typography } from '@mui/material';
import { ContentCopy } from '@mui/icons-material';
import { toast } from 'sonner';
import { useTranslate } from '@/i18n/i18n';
import { useAppContext } from '@/lib/toa-context';
import SideCard from './SideCard';
import NextLink from 'next/link';

const APICard = () => {
  const t = useTranslate();
  const { user } = useAppContext();

  if (!user) return null;

  const copy = (value: string) =>
    navigator.clipboard
      .writeText(value)
      .then(() => toast.success(t('pages.account.api_card.copied')))
      .catch(err => {
        console.error('[api-card] copy failed', err);
        toast.error(`Copy failed: ${err?.message ?? err}`);
      });

  return (
    <>
      <SideCard
        title="pages.account.api_card.title"
        description="pages.account.api_card.description"
      >
        {/* API Key Generated */}
        {user.apiKey ? (
          <>
            <Typography variant="subtitle2">{t('pages.account.api_card.your_key')}</Typography>
            <Stack direction="row" alignItems="center" gap={1} mt={0.5}>
              <code className="api-key">{user.apiKey}</code>
              <Tooltip title={t('pages.account.api_card.copy')}>
                <IconButton
                  size="small"
                  aria-label={t('pages.account.api_card.copy')}
                  onClick={() => copy(user.apiKey!)}
                >
                  <ContentCopy fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </>
        ) : (
          <Typography fontWeight={500}>{t('pages.account.api_card.generating_key')}</Typography>
        )}

        {/* API Docs */}
        <Typography sx={{ marginTop: 2 }} variant="subtitle1">
          Check out the{' '}
          <NextLink href="/apidocs" passHref legacyBehavior>
            <Link>API Documentation</Link>
          </NextLink>{' '}
          for more information.
        </Typography>
      </SideCard>
      <style jsx>{`
        .api-key {
          display: block;
          flex: 1;
          min-width: 0;
          color: #2563eb;
          background: #eff6ff;
          line-height: 1.2;
          white-space: nowrap;
          overflow-x: auto;
          padding: 0.5rem;
          border-radius: 0.5rem;
        }
      `}</style>
    </>
  );
};

export default APICard;

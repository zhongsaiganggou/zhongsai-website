import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MOCK_CERTIFICATES, type ICertificate } from '@/data/certificates';
import { useLanguage, useT } from '@/lib/i18n';

// 资质证书明细区：欧标/焊接认证 + 管理体系与国内资质，两张可查证表格
function CertificateRows({ rows }: { rows: ICertificate[] }) {
  const { lang } = useLanguage();
  const t = useT();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="whitespace-nowrap">{t('certs.col.cert')}</TableHead>
          <TableHead className="whitespace-nowrap">{t('certs.col.code')}</TableHead>
          <TableHead className="whitespace-nowrap">{t('certs.col.issuer')}</TableHead>
          <TableHead className="whitespace-nowrap">{t('certs.col.scope')}</TableHead>
          <TableHead className="whitespace-nowrap">{t('certs.col.validity')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((c) => (
          <TableRow key={c.id}>
            <TableCell className="font-medium align-top">
              <span className="block max-w-[300px] whitespace-normal">{c.nameEn}</span>
              <span className="block max-w-[300px] whitespace-normal text-xs font-normal text-muted-foreground">{c.nameZh}</span>
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums align-top">{c.code}</TableCell>
            <TableCell className="align-top">
              <span className="block max-w-[220px] whitespace-normal text-sm">{c.issuer[lang]}</span>
            </TableCell>
            <TableCell className="align-top">
              <span className="block max-w-[300px] whitespace-normal text-sm">{c.scope[lang]}</span>
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums align-top">{c.validity}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function CertificatesSection() {
  const t = useT();

  const euRows = MOCK_CERTIFICATES.filter((c) => c.group === 'eu-welding');
  const systemRows = MOCK_CERTIFICATES.filter((c) => c.group === 'system-domestic');

  return (
    <section id="certificates" className="w-full py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold">{t('certs.title')}</h2>
          <p className="mt-3 text-muted-foreground">{t('certs.subtitle')}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('certs.group.eu')}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="w-full overflow-x-auto">
              <CertificateRows rows={euRows} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('certs.group.system')}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="w-full overflow-x-auto">
              <CertificateRows rows={systemRows} />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

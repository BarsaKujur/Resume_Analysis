
import React, { useEffect } from 'react';
import { models } from 'powerbi-client';

function PowerBIEmbed({ reportId, embedUrl, accessToken }) {
  useEffect(() => {
    const powerbi = new PowerBIClient();
    
    const config = {
      type: 'report',
      id: reportId,
      embedUrl: embedUrl,
      accessToken: accessToken,
      tokenType: models.TokenType.Embed,
      settings: {
        panes: {
          filters: {
            expanded: false,
            visible: false
          }
        }
      }
    };

    const reportContainer = document.getElementById('powerbi-report');
    const report = powerbi.embed(reportContainer, config);

    report.on('loaded', () => {
      console.log('Report loaded');
    });

    return () => {
      report.off('loaded');
    };
  }, [reportId, embedUrl, accessToken]);

  return ( " "
    
  );
}

export default PowerBIEmbed;
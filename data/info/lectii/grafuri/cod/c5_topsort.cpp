#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], gint[101], c[101];

int main()
{
    int x, y, st = 1, dr = 0, cnt = 0;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = 1;
        gint[y]++;                      // grad interior
    }
    for (int i = 1; i <= n; i++)
        if (gint[i] == 0) c[++dr] = i;  // nodurile fara predecesori
    while (st <= dr)
    {
        x = c[st++];
        cnt++;
        for (y = 1; y <= n; y++)
        {
            if (a[x][y] == 1)
            {
                gint[y]--;              // "sterg" arcul (x,y)
                if (gint[y] == 0) c[++dr] = y;
            }
        }
    }
    if (cnt < n) cout << "graful are circuit";
    else
        for (int i = 1; i <= n; i++) cout << c[i] << " ";
    return 0;
}
